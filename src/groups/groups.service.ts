import { from } from 'form-data';
import { IsEmail } from 'class-validator';
import { Injectable, NotFoundException, Body } from '@nestjs/common';
import { Group, GroupMember } from './schemas/group.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { promises } from 'dns';
import { CounterService } from 'src/common/services/counter.services';
import { error, group, log } from 'console';
import { Counter } from 'src/common/schemas/counter.schema';
import { find } from 'rxjs';
import { AddExpensesDto } from './DTOs/addExpense.dto';
import { CreateGroupDto } from './DTOs/createGroup.dto';
import { User } from 'src/auth/schemas/user.schema';
import { BadRequestException } from '@nestjs/common';
import { PaymentsDto } from './DTOs/payments.dto';
import { UpdateGroup } from './DTOs/updateGroup.dto';


@Injectable()
export class GroupService {
    constructor(
        @InjectModel(Group.name)
        private groupModel: Model<Group>,
        @InjectModel(Counter.name)
        private counterModel: Model<Counter>,
        private readonly counterService: CounterService,
        @InjectModel(User.name)
        private userModel: Model<User>
    ) { }

    async newGroup(createGroupDto: any): Promise<Group> {
        const { groupName, category, description, groupMembers } = createGroupDto;

        const missingEmails: string[] = [];

        for (const members of groupMembers) {
            const existingUsers = await this.userModel.findOne({ email: members.email });
            if (!existingUsers) missingEmails.push(members.email);

            if (missingEmails.length > 0) {
                throw new BadRequestException(
                    `These users do not exist: ${missingEmails.join(', ')}. Please ask them to sign up.`
                )
            }
        }

        const nextGroupId = await this.counterService.getNextSequence('groupId');

        // const membersEmail = await 

        const memberIds = groupMembers.map((member, index) => ({
            ...member,
            memberId: index + 1,
            balanceAmount: 0
        }));

        const group = await this.groupModel.create({
            groupId: nextGroupId,
            groupName,
            category,
            description,
            groupMembers: memberIds,
            expenses: [],
            payments: [],
            date: new Date()
        })

        console.log('Group created successfully!', group)
        return group
    }

    async groups() {
        const groups = await this.groupModel.find();
        if (groups.length === 0) {
            return "No Group found, Create new group now!!"
        }
        return groups
    }

    async myGroups(email: string) {
        const myGroups = await this.groupModel.find({ "groupMembers.email": email });
        if (!myGroups) {
            throw new NotFoundException('Unable to find groups');
        }
        return myGroups;
    }

    async deleteAllGroups() {
        await this.groupModel.deleteMany({});
        await this.counterModel.updateOne(
            { name: 'groupId' },
            { $set: { seq: 0 } },
            { upsert: true }
        )

        return "All the groups has been deleted successfully!"
    }

    async findGroup(groupId: number) {
        const findGroup = await this.groupModel.findOne({ groupId }).exec();
        if (!findGroup) {
            throw new NotFoundException('Group Not Found!!');
        }
        console.log('Group has found Successfully!')
        return findGroup
    }

    async deleteGroup(groupId: number) {
        const findAndDelete = await this.groupModel.deleteOne({ groupId }).exec();
        if (!findAndDelete) {
            throw new NotFoundException('Group not found!')
        }
        console.log('Group has been deleted successfully!', findAndDelete)
        return ('Group has been deleted successfully!');
    }

    async addExpenses(groupId: number, expenseData: AddExpensesDto, user: any) {
        const group = await this.groupModel.findOne({ groupId });
        if (!group) throw new NotFoundException('Group not found!');

        const email = user.email?.trim().toLowerCase();
        const name = user.userName?.trim().toLowerCase();

        const loginUser = group.groupMembers.find(
            (member) =>
                member.email?.trim().toLowerCase() === email &&
                member.name?.trim().toLowerCase() === name
        );

        console.log("loginUser", loginUser)

        group.expenseCounter += 1;
        const newExpense = {
            ...expenseData,
            expenseId: group.expenseCounter,
            date: new Date()
        };


        group.expenses.push(newExpense);

        const paidBy = newExpense.paidBy.trim().toLowerCase();
        const amount = Number(newExpense.amount);
        const totalMembers = group.groupMembers.length;
        const eachShare = amount / totalMembers;
        const splitType = newExpense.splitType;


        const loginUserName = loginUser?.name.trim().toLowerCase();
        group.groupMembers.forEach(member => {
            const memberName = member.name?.trim().toLowerCase();
            if (paidBy == loginUserName) {
                member.balanceAmount += eachShare

            } else {

                if (splitType === 'Equal') {
                    if (memberName === paidBy && paidBy != loginUserName) {
                        member.balanceAmount = member.balanceAmount - eachShare;
                    }

                    // else {
                    //     member.balanceAmount -= eachShare
                    // }

                }

            }

        });

        group.totalAmount += Number(expenseData.amount);
        group.markModified('groupMembers')
        group.markModified('totalAmount')
        await group.save();
        return group;
    }

    async payments(groupId: number, body: PaymentsDto) {
        const group = await this.groupModel.findOne({ groupId });
        if (!group) {
            throw new NotFoundException('Group doesnt exist, check the group id once again!!')
        };

        const fromExists = group.groupMembers.some(
            (member) => member.name === body.from
        );

        const toExists = group.groupMembers.some(
            (member) => member.name === body.to
        );

        if (!fromExists || !toExists) {
            throw new BadRequestException('Invalid "from" or "to": Member doesn"t exists!!')
        }

        group.paymentsCounter += 1;

        const newPayment = {
            ...body,
            paymentId: group.paymentsCounter,
            date: new Date()
        };

        group.payments.push(newPayment);

        group.groupMembers.forEach((members) => {
            if (members.name === body.to) {
                members.balanceAmount += body.amount;
            }
        });

        group.markModified('groupMembers');
        group.markModified('payments');
        await group.save()

        return group;
    }

    async groupUpdate(body: UpdateGroup, groupId: number) {
        const group = await this.groupModel.findOne({ groupId });
        if (!group) {
            throw new NotFoundException('Unable to find group!');
        };

        const [member] = body.newMembers || [];
        if (member) {
            const { name, email } = member;
            console.log("Name:", name, "Email:", email);
        }


        if (body.groupName) group.groupName = body.groupName;
        if (body.category) group.category = body.category;
        if (body.description) group.description = body.description;

        if (body.newMembers && body.newMembers.length > 0) {
            const existingMails = group.groupMembers.map(member =>
                member.email.toLowerCase().trim()
            );

            const newMemberEmails = body.newMembers.map(m =>
                m.email.toLowerCase().trim()
            );

            const registeredMembers = await this.userModel.find({
                email: { $in: newMemberEmails }
            });

            const registeredEmails = registeredMembers.map(user =>
                user.email.toLowerCase().trim()
            );


            const filteredmembers: GroupMember[] = [];

            for (const member of body.newMembers) {
                const email = member.email.toLowerCase().trim();

                const isRegistered = registeredEmails.includes(email);
                const alreadyExists = existingMails.includes(email);

                if (isRegistered && !alreadyExists) {
                    const nextMemberId = await this.counterService.getNextSequence('memberId');

                    const updatedMembers = {
                        memberId: nextMemberId + 1,
                        name: member.name,
                        email: member.email,
                        balanceAmount: 0
                    }

                    filteredmembers.push(updatedMembers)
                }
            }


            group.groupMembers.push(...filteredmembers)
        }

        await group.save();
        console.log('Group Updated Successfully!')
        return group
    }
}

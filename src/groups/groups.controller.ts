import { Body, Controller, Delete, Get, Injectable, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import { GroupService } from './groups.service';
import { CreateGroupDto } from './DTOs/createGroup.dto';
import { AddExpensesDto } from './DTOs/addExpense.dto';
import { AuthGuard } from '@nestjs/passport';
import { PaymentsDto } from './DTOs/payments.dto';
import { UpdateGroup } from './DTOs/updateGroup.dto';

@Controller('groups')
export class GroupController {
    constructor(
        private readonly groupServices: GroupService
    ) {}

    @Post()
    @UseGuards(AuthGuard())
    async createGroup(
        @Body()
        createGroupDto: CreateGroupDto
    ) {
        return await this.groupServices.newGroup(createGroupDto)
    }

    @Get()
    @UseGuards(AuthGuard())
    async getGroups() {
        return this.groupServices.groups()
    }


    @Get('my-groups')
    @UseGuards(AuthGuard('jwt'))
    async myGroups(
        @Req() 
        req: any
    ) {
        console.log(req);
        const user = req.user as any
        const { email } = user
        return this.groupServices.myGroups(email);
    }

    @Delete()
    @UseGuards(AuthGuard())
    async deleteAllGroups() {
        return this.groupServices.deleteAllGroups()
    }

    @Get(':groupId')
    async findById(
        @Param('groupId')
        groupId: number
    ) {
        return await this.groupServices.findGroup(groupId)
    }

    @Delete(':groupId')
    async findAndDelete(
        @Param('groupId')
        id: number
    ) {
        return await this.groupServices.deleteGroup(id)
    }

    @UseGuards(AuthGuard('jwt'))
    @Put('expenses/:groupId')
    async addExpense(
        @Param('groupId')
        groupId: number,
        @Body()
        expenseData: AddExpensesDto,
        @Req()
        req: any
    ) {
        const user = req.user as any
        return await this.groupServices.addExpenses(+groupId, expenseData, user);
    }

    @Post('payments/:groupId')
    @UseGuards(AuthGuard())
    async payments(
        @Param('groupId') groupId: number,
        @Body() body: PaymentsDto
    ) {
        return this.groupServices.payments(groupId, body)
    }


    @UseGuards(AuthGuard())
    @Put('update/:groupId')
    async updateGroup(
        @Param('groupId')
        groupId: number,
        @Body()
        body: UpdateGroup
    )
    {
        return this.groupServices.groupUpdate(body, groupId)
    }
}

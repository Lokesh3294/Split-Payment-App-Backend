// async addExpenses(body: any, id: string, req: any) {
//     var loginUserBalance = 0;
//     const group = await this.groupModel.findById(id);

//     const email = req.user.email?.trim().toLowerCase();
//     const name = req.user.userName?.trim().toLowerCase();
//     const loginUser = await this.groupModel.findOne({
//       _id: id,
//       groupMembers: {
//         $elemMatch: {
//           email: email,
//           name: name,
//         },
//       },
//     });

//     if (loginUser) {
//       const matchingMember = loginUser.groupMembers.find(
//         (member) =>
//           member.email?.trim().toLowerCase() == email &&
//           member.name?.trim().toLowerCase() == name,
//       );
//       if (matchingMember) {
//         console.log('Balance Amount', matchingMember.balanceAmount);
//         loginUserBalance = 
//         matchingMember.balanceAmount;
//       } else {
//         console.log('no user found');
//       }
//     }
//     console.log('name', name);
//     console.log('email', email);

//     if (!group) {
//       throw new UnauthorizedException('Group not found');
//     }
//     group.expenses.push(body);

//     const updatedExpenses = await group.save();

//     //getting expense array
//     const lastExpense =
//       updatedExpenses.expenses[updatedExpenses.expenses.length - 1];
//     //getting split type
//     const splitType = lastExpense.splitType;
//     console.log('splitType', splitType);

//     //TO know the balance of expense paid person
//     const paidByName = lastExpense.paidBy.trim().toLowerCase();
//     console.log('paidUser', paidByName);
//     const paidByBalance = group?.groupMembers.find(
//       (ele) =>
//         ele.name?.trim().toLowerCase() === paidByName?.trim().toLowerCase(),
//     );
//     let paidByUSerBalance = paidByBalance?.balanceAmount || 0;
//     console.log('paidByBalance', paidByBalance?.balanceAmount);
//     console.log('paidByName', paidByBalance?.name);

//     //getting amount
//     const amount = lastExpense.amount;
//     console.log(amount);
//     //getting total members
//     const totalMembers = group.groupMembers.length;
//     console.log('totalMembers', totalMembers);

//     const eachPersonAmount = amount / totalMembers;

//     //if login user adds the expenses
//     function UpdateBalance(allMembers: any) {
//       allMembers.forEach((member: any) => {
        
//         if (paidByName == name && splitType == 'equal') { 
//           member.balanceAmount += eachPersonAmount;
//           console.log('login user balance', eachPersonAmount);
//         } else {
//           //if other user add the expenses
//           if (
//             splitType == 'equal' &&
//             member.name == paidByName &&
//             member.name != name
//           ) {
//             // const UserBalance = paidByUSerBalance - eachPersonAmount;
//             member.balanceAmount = member.balanceAmount - eachPersonAmount;
//             console.log('divided balance', member.balanceAmount);
//           }
//         }
//       });
//       return allMembers;
//     }
//     let allmembers = UpdateBalance(group.groupMembers);
//     console.log(allmembers);

//     group.groupMembers = allmembers;
//     group.markModified('groupMembers'); 
//     await group.save();

//     return updatedExpenses;
//   }
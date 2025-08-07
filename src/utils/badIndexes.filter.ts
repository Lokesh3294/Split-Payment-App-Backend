
import { Connection } from "mongoose";
import { GroupSchema } from "src/groups/schemas/group.schema";

export async function removeBadExpenses(connection: Connection): Promise<void> {
    const GroupModel = connection.model('Group', GroupSchema);

    try{
        const indexes = await GroupModel.collection.indexes();
        const badIndex = await indexes.find(index => index.name === 'expenses.expenseId_1');
        if(badIndex) {
            await GroupModel.collection.dropIndex('expenses.expenseId_1');
            console.log('Bad index expenseId_1 has been dropped from the db!');
        } else {
            console.log('No bad index has been found in the db.');
        }
    } catch(error) {
        console.error('Failed to check or drop index:', error)
    }
}

export async function removeBadEmail(connection: Connection): Promise<void> {
    const GroupModel = connection.model('Group', GroupSchema);

    try{
        const indexes = await GroupModel.collection.indexes();
        const badIndex = await indexes.find(index => index.name === 'groupMembers.email_1');
        if(badIndex) {
            await GroupModel.collection.dropIndex('groupMembers.email_1');
            console.log('Bad index expenseId_1 has been dropped from the db!');
        } else {
            console.log('No bad index has been found in the db.');
        }
    } catch(error) {
        console.error('Failed to check or drop index:', error)
    }
}


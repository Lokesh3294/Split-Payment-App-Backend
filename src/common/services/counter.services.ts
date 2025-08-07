import { CounterDocument } from './../schemas/counter.schema';
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Counter } from "../schemas/counter.schema";
import { Model } from "mongoose";


@Injectable()
export class CounterService {
    constructor(
        @InjectModel(Counter.name)
        private counterModel: Model<CounterDocument>
    ) {}

    async getNextSequence(sequenceName: string): Promise<number> {
        const updated = await this.counterModel.findOneAndUpdate(
            { name: sequenceName },
            { $inc: {seq: 1}},
            {new: true, upsert: true}
        )

        return updated.seq;
    };
}
import { MongooseModule, Schema } from '@nestjs/mongoose';
import { Module } from "@nestjs/common";
import { Counter, CounterSchema } from './schemas/counter.schema';
import { CounterService } from './services/counter.services';



@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Counter.name, schema: CounterSchema}
        ])
    ],
    // controllers: [CounterService],
    providers: [CounterService],
    exports: [CounterService]
})

export class CommonModule {}
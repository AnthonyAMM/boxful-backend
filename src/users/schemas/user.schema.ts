import {
    Prop,
    Schema,
    SchemaFactory
}
    from '@nestjs/mongoose';

@Schema()

export class User {

    @Prop({
        required: true
    })
    name: string;

    @Prop({
        required: true
    })
    lastName: string;

    @Prop({
        required: true
    })
    gender: string;

    @Prop({
        required: true
    })
    birthDate: Date;

    @Prop({
        required: true
    })
    whatsapp: string;

    @Prop({
        required: true,
        unique: true
    })
    email: string;

    @Prop({
        required: true
    })
    password: string;

}

export const UserSchema =
    SchemaFactory.createForClass(
        User
    );
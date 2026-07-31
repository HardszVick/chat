import mongoose, { Schema, Types } from "mongoose"

export interface IMessage extends Document {
  conversation: Types.ObjectId
  senderId: string 
  content: string
  readBy: string[]
  createdAt: Date
  updatedAt: Date
  deletedAt: Date | null
}

const MessageSchema = new Schema<IMessage>(
  {
    conversation: {
      type: Schema.Types.ObjectId,
      ref: 'Conversation',
      required: true,
    },
    senderId: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    readBy: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
)

MessageSchema.index({ conversation: 1, createdAt: 1 })

export const Message = mongoose.model<IMessage>('Message', MessageSchema)
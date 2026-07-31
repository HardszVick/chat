import mongoose, { Schema, Types } from "mongoose";

export interface IConversation extends Document {
  participants: string[] 
  isGroup: boolean
  name?: string
  lastMessage?: Types.ObjectId
  createdAt: Date
  updatedAt: Date
}

const ConversationSchema = new Schema<IConversation>(
  {
    participants: [
      {
        type: String, 
        required: true,
      },
    ],
    isGroup: {
      type: Boolean,
      default: false,
    },
    name: {
      type: String,
      trim: true,
    },
    lastMessage: {
      type: Schema.Types.ObjectId,
      ref: 'Message',
    },
  },
  { timestamps: true }
)

ConversationSchema.index({ participants: 1 })

export const Conversation = mongoose.model<IConversation>(
  'Conversation',
  ConversationSchema
)
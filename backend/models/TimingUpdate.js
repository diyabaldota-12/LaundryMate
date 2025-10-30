import mongoose from "mongoose";

const timingUpdateSchema = new mongoose.Schema({
  laundryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['open', 'closed', 'delayed'],
    default: 'open'
  },
  message: {
    type: String,
    default: ''
  },
  updatedOpeningHours: {
    type: String
  },
  expectedOpenTime: {
    type: Date
  }
}, { timestamps: true });

const TimingUpdate = mongoose.model("TimingUpdate", timingUpdateSchema);
export default TimingUpdate;
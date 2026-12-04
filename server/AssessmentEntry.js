import mongoose from 'mongoose'
import { isCalendarDate, stageNames } from '../shared/assessment.js'

const assessmentEntrySchema = new mongoose.Schema(
  {
    taskName: { type: String, trim: true, required: true, maxlength: 120 },
    moduleName: { type: String, trim: true, required: true, maxlength: 80 },
    deadlineDate: { type: String, required: true, validate: isCalendarDate, index: true },
    plannedHours: {
      type: Number,
      required: true,
      min: 0.5,
      max: 500,
      validate: (value) => Number.isInteger(value * 2),
    },
    stage: { type: String, required: true, enum: Object.keys(stageNames) },
    details: { type: String, trim: true, maxlength: 1000, default: '' },
  },
  { timestamps: true, versionKey: false, bufferCommands: false, strict: 'throw' },
)

export const AssessmentEntry = mongoose.model('AssessmentEntry', assessmentEntrySchema)

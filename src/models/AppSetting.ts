import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

// Workspace-wide settings an administrator can change, one document per
// setting. Today there is one: key "recordRequirements" (see
// lib/recordRequirements.ts), whose value is { material, sideImages, modelImages }.
// A missing document means "use the defaults".
const AppSettingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    value: { type: Schema.Types.Mixed },
    updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export type AppSettingDoc = InferSchemaType<typeof AppSettingSchema>;
export default (models.AppSetting as Model<AppSettingDoc>) || model<AppSettingDoc>("AppSetting", AppSettingSchema);

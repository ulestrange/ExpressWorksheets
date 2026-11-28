import { Schema, model } from 'mongoose';

// One document per active refresh token (one per logged-in browser/device).
// We store a SHA-256 hash of the token, never the token itself, so a leaked
// database can't be used to log in as anyone.
const refreshTokenSchema = new Schema(
  {
    tokenHash: { type: String, required: true, unique: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    // TTL index: MongoDB deletes the document automatically once this date passes
    expiresAt: { type: Date, required: true, expires: 0 },
  },
  { timestamps: true }
);

export const RefreshTokenModel = model('RefreshToken', refreshTokenSchema);

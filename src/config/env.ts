import { z } from 'zod';
const schema=z.object({EXPO_PUBLIC_API_BASE_URL:z.string().url(),EXPO_PUBLIC_APP_ENV:z.enum(['development','preview','production']).default('development'),EXPO_PUBLIC_ENABLE_MOCK_MODE:z.enum(['true','false']).default('false'),EXPO_PUBLIC_GOOGLE_MAPS_API_KEY:z.string().optional(),EXPO_PUBLIC_EAS_PROJECT_ID:z.string().optional()});
const parsed=schema.safeParse(process.env); if(!parsed.success) throw new Error(`Invalid public environment: ${parsed.error.message}`);
export const env={...parsed.data, mockMode:parsed.data.EXPO_PUBLIC_ENABLE_MOCK_MODE==='true'} as const;
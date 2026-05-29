import { createClerkClient } from '@clerk/nextjs/server';

const clerkSecretKey = process.env.CLERK_SECRET_KEY;

if (!clerkSecretKey) {
  console.error('CLERK_SECRET_KEY is not defined. Run with: node --env-file=.env.local scripts/promote-to-admin.mjs <user_id>');
  process.exit(1);
}

const clerk = createClerkClient({ secretKey: clerkSecretKey });

const userId = process.argv[2];

if (!userId) {
  console.error('Please provide a User ID: node scripts/promote-to-admin.mjs <user_id>');
  process.exit(1);
}

async function promoteUser() {
  try {
    const user = await clerk.users.getUser(userId);
    console.log(`Promoting user: ${user.firstName} ${user.lastName} (${user.emailAddresses[0].emailAddress})`);

    await clerk.users.updateUser(userId, {
      publicMetadata: {
        ...user.publicMetadata,
        role: 'admin',
      },
    });

    console.log('Successfully promoted user to admin!');
  } catch (error) {
    console.error('Error promoting user:', error.message);
  }
}

promoteUser();

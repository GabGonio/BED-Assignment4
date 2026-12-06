import { auth } from "../config/firebaseConfig";

const users = [
    {email: "officer@pixell-river.com", role: "officer" },
    {email: "manager@pixell-river.com", role: "manager" },
    {email: "admin@pixell-river.com", role: "admin" },
];

const assignRoles = async (): Promise<void> => {
    for (const user of users) {
        const firebaseUser = await auth.getUserByEmail(user.email);

        await auth.setCustomUserClaims(firebaseUser.uid, {
            ...firebaseUser.customClaims,
            role: user.role,
        });

        console.log(`Assigned ${user.role} role to ${user.email}`);
    }
};

assignRoles().catch((error: unknown) => {
    console.error("Failed to assign roles:", error);
    process.exitCode = 1;
});
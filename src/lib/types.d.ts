export const PRISMA_FAIL_CODE = {
    UNIQUE_CONSTAINT_FAIL_CODE: "P2002",
} as const;

export type PRISMA_FAIL_CODE = (typeof PRISMA_FAIL_CODE)[keyof typeof PRISMA_FAIL_CODE]

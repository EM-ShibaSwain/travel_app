/**
 * Auth & agency-registration API.
 *
 * The HLD backend is Spring Boot. Until those endpoints exist, these functions
 * simulate the calls so the screens can be exercised end to end. Swap each body
 * for a `fetch` to the matching endpoint — the request/response types stay the same.
 *
 * Security notes (HLD §4.4 / §9.1): the tenant is resolved on the server from the
 * authenticated membership — the `workspace` sent here is only a login hint.
 */

export type SignInRequest = {
  workspace: string;
  email: string;
  password: string;
  remember: boolean;
};

export type OwnerAccount = {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
};

/** HLD §5.3 agency information. */
export type AgencyDetails = {
  agencyName: string;
  workspace: string;
  contactNumber: string;
  businessEmail: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  country: string;
  gstin?: string;
  registrationNumber?: string;
  registrationDocument?: File | null;
};

/** HLD §5.4 agency lifecycle. */
export type AgencyStatus =
  | "PENDING_VERIFICATION"
  | "APPROVED"
  | "ACTIVE"
  | "REJECTED"
  | "SUSPENDED"
  | "INACTIVE";

export type RegistrationResult = {
  applicationId: string;
  status: AgencyStatus;
  verificationEmail: string;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly field?: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function signIn(req: SignInRequest): Promise<{ agencyName: string; agencyInitials: string }> {
  // TODO: POST /api/auth/login
  await wait(700);
  if (req.password.length < 8) {
    throw new ApiError("That email and password don’t match.", "password");
  }
  return { agencyName: "Odisha Travels", agencyInitials: "OT" };
}

const TAKEN_WORKSPACES = new Set(["odishatravels", "demo", "admin", "www", "app"]);

export async function checkWorkspace(workspace: string): Promise<boolean> {
  // TODO: GET /api/agencies/workspace-availability?name=
  await wait(250);
  return !TAKEN_WORKSPACES.has(workspace);
}

export async function registerAgency(owner: OwnerAccount, agency: AgencyDetails): Promise<RegistrationResult> {
  // TODO: POST /api/agencies/registrations (multipart when a document is attached)
  await wait(900);
  void agency;
  return {
    applicationId: `AG-${Math.floor(100 + Math.random() * 900)}-${new Date().getFullYear().toString().slice(2)}11`,
    status: "PENDING_VERIFICATION",
    verificationEmail: owner.email,
  };
}

export async function verifyEmail(applicationId: string, code: string): Promise<void> {
  // TODO: POST /api/agencies/registrations/{applicationId}/verify-email
  await wait(700);
  void applicationId;
  if (code === "000000") {
    throw new ApiError("That code is incorrect or has expired.");
  }
}

export async function resendVerification(applicationId: string): Promise<void> {
  // TODO: POST /api/agencies/registrations/{applicationId}/resend-code
  void applicationId;
  await wait(400);
}

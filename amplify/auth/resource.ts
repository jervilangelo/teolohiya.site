import { defineAuth } from "@aws-amplify/backend";

export const auth = defineAuth({
  loginWith: {
    email: {
      verificationEmailStyle: "CODE",
      verificationEmailSubject: "Your Teolohiya.site verification code",
      verificationEmailBody: (createCode) =>
        `Welcome to Teolohiya.site, a public book listing for Christian books in the Philippines.\n\nYour verification code is ${createCode()}.\n\nEnter it on the sign-up page to confirm your email address. If you didn't create an account, you can ignore this message.\n\nTeolohiya.site`,
    },
  },
  groups: ["admin", "moderator"],
});
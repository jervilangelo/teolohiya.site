import { type ClientSchema, a, defineData } from "@aws-amplify/backend";

const schema = a.schema({
  Listing: a
    .model({
      title: a.string().required(),
      author: a.string().required(),
      category: a.string().required(),
      condition: a.enum(["NEW", "LIKE_NEW", "VERY_GOOD", "GOOD", "ACCEPTABLE", "HEAVILY_USED"]),
      transaction: a.enum(["MEETUP", "ONLINE", "BOTH"]),
      price: a.integer().required(),
      city: a.string().required(),
      province: a.string().required(),
      notes: a.string(),
      contactLink: a.string(),
      photoPaths: a.string().array().required(),
      sellerName: a.string().required(),
      status: a.enum(["ACTIVE", "REMOVED"]),
      owner: a.string().authorization((allow) => [
        allow.guest().to(["read"]),
        allow.authenticated().to(["read"]),
        allow.owner().to(["read", "delete"]),
        allow.group("admin").to(["read"]),
      ]),
    })
    .authorization((allow) => [
      allow.guest().to(["read"]),
      allow.authenticated().to(["read"]),
      allow.owner(),
      allow.group("admin").to(["read", "update", "delete"]),
    ]),

  Profile: a
    .model({
      displayName: a.string().required(),
      city: a.string(),
      province: a.string(),
      contactLink: a.string(),
      owner: a.string().authorization((allow) => [
        allow.guest().to(["read"]),
        allow.authenticated().to(["read"]),
        allow.owner().to(["read", "delete"]),
      ]),
    })
    .authorization((allow) => [
      allow.guest().to(["read"]),
      allow.authenticated().to(["read"]),
      allow.owner(),
    ]),

  Report: a
    .model({
      targetType: a.enum(["LISTING", "PROFILE"]),
      targetId: a.string().required(),
      reason: a.string().required(),
      status: a.enum(["OPEN", "RESOLVED"]),
    })
    .authorization((allow) => [
      allow.authenticated().to(["create"]),
      allow.group("admin"),
    ]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: { defaultAuthorizationMode: "userPool" },
});
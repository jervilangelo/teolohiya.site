import { type ClientSchema, a, defineData } from "@aws-amplify/backend";
import { moderation } from "../functions/moderation/resource";

const schema = a
  .schema({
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
        status: a.string().authorization((allow) => [
          allow.owner().to(["read"]),
          allow.group("admin").to(["read"]),
          allow.group("moderator").to(["read"]),
        ]),
        rejectionReason: a.string().authorization((allow) => [
          allow.owner().to(["read"]),
          allow.group("admin").to(["read"]),
          allow.group("moderator").to(["read"]),
        ]),
        reviewedBy: a.string().authorization((allow) => [
          allow.owner().to(["read"]),
          allow.group("admin").to(["read"]),
          allow.group("moderator").to(["read"]),
        ]),
        reviewedAt: a.datetime().authorization((allow) => [
          allow.owner().to(["read"]),
          allow.group("admin").to(["read"]),
          allow.group("moderator").to(["read"]),
        ]),
        submittedAt: a.datetime().authorization((allow) => [
          allow.owner().to(["read"]),
          allow.group("admin").to(["read"]),
          allow.group("moderator").to(["read"]),
        ]),
        owner: a.string().authorization((allow) => [
          allow.owner().to(["read"]),
          allow.group("admin").to(["read"]),
          allow.group("moderator").to(["read"]),
        ]),
      })
      .authorization((allow) => [
        allow.owner().to(["create", "read", "update"]),
        allow.group("admin").to(["read", "delete"]),
        allow.group("moderator").to(["read"]),
      ]),

    PublicListing: a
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
        sellerId: a.string().required(),
        publishedAt: a.datetime(),
      })
      .authorization((allow) => [
        allow.guest().to(["read"]),
        allow.authenticated().to(["read"]),
      ]),

    ModerationLog: a
      .model({
        action: a.enum([
          "SUBMITTED", "APPROVED", "REJECTED", "REMOVED", "WITHDRAWN",
          "DELETED", "ROLE_GRANTED", "ROLE_REVOKED", "MIGRATED",
        ]),
        listingId: a.string(),
        subjectUserId: a.string(),
        actorId: a.string().required(),
        actorName: a.string(),
        reason: a.string(),
      })
      .authorization((allow) => [
        allow.group("admin").to(["read"]),
        allow.group("moderator").to(["read"]),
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
        allow.group("moderator").to(["read", "update"]),
      ]),

    searchUsers: a
      .query()
      .arguments({ query: a.string().required() })
      .returns(a.json())
      .authorization((allow) => [allow.group("admin")])
      .handler(a.handler.function(moderation)),

    listTeam: a
      .query()
      .arguments({ scope: a.string() })
      .returns(a.json())
      .authorization((allow) => [allow.group("admin")])
      .handler(a.handler.function(moderation)),

    submitListing: a
      .mutation()
      .arguments({ listingId: a.string().required() })
      .returns(a.json())
      .authorization((allow) => [allow.authenticated()])
      .handler(a.handler.function(moderation)),

    reviewListing: a
      .mutation()
      .arguments({
        listingId: a.string().required(),
        decision: a.string().required(),
        reason: a.string(),
        seenUpdatedAt: a.string().required(),
      })
      .returns(a.json())
      .authorization((allow) => [allow.groups(["admin", "moderator"])])
      .handler(a.handler.function(moderation)),

    deleteListingSafe: a
      .mutation()
      .arguments({ listingId: a.string().required() })
      .returns(a.json())
      .authorization((allow) => [allow.authenticated()])
      .handler(a.handler.function(moderation)),

    withdrawListingSafe: a
      .mutation()
      .arguments({ listingId: a.string().required() })
      .returns(a.json())
      .authorization((allow) => [allow.authenticated()])
      .handler(a.handler.function(moderation)),

    removeListingSafe: a
      .mutation()
      .arguments({ listingId: a.string().required(), reason: a.string().required() })
      .returns(a.json())
      .authorization((allow) => [allow.groups(["admin", "moderator"])])
      .handler(a.handler.function(moderation)),

    migrateExistingListings: a
      .mutation()
      .arguments({ dryRun: a.boolean() })
      .returns(a.json())
      .authorization((allow) => [allow.group("admin")])
      .handler(a.handler.function(moderation)),

    setModerator: a
      .mutation()
      .arguments({ username: a.string().required(), enable: a.boolean().required() })
      .returns(a.json())
      .authorization((allow) => [allow.group("admin")])
      .handler(a.handler.function(moderation)),
  })
  .authorization((allow) => [allow.resource(moderation)]);

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: { defaultAuthorizationMode: "userPool" },
});
import { defineStorage } from "@aws-amplify/backend";

export const storage = defineStorage({
  name: "teolohiyaPhotos",
  access: (allow) => ({
    "photos/{entity_id}/*": [
      allow.guest.to(["read"]),
      allow.entity("identity").to(["read", "write", "delete"]),
    ],
  }),
});

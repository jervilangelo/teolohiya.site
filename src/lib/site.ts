export const SITE = {
  name: "Teolohiya.site",
  url: "https://teolohiya.site",
  contactEmail: "deleonangelojervil@gmail.com",
  portfolio: "https://jervilangelo.online",
  github: "https://github.com/jervilangelo",
  linkedin: "https://www.linkedin.com/in/jervilangelo/",
};

export function projectMail(subject: string) {
  return `mailto:${SITE.contactEmail}?subject=${encodeURIComponent("Teolohiya.site — " + subject)}`;
}

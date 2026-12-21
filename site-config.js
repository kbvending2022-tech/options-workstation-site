// Where the website sends sign-ups: your bot's public address (the owner copy on Railway), no trailing slash.
// Leave empty until Stripe is set up: the Join page then shows "sign-up opens soon" with an email link instead.
window.OWS_CONFIG = {
  botApiUrl: "",                                  // e.g. "https://workstation-production-xxxx.up.railway.app"
  venmoUser: "OptionsWorkstation",                                  // your Venmo Business username WITHOUT the @, e.g. "OptionsWorkstation". Empty = Venmo page says "opens soon".
  venmoPrice: 80,                                 // Venmo monthly price in dollars
  contactEmail: "support@getoptionsworkstation.com",
  deployUrl: "https://railway.com/deploy/4mitYW?referralCode=K5L_Mc&utm_medium=integration&utm_source=template&utm_campaign=generic"   // your Railway template link ("Deploy my bot")
};

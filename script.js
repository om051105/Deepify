const clientId = "9403340c469f4d368d4f7e10ebff2914";
const redirectUri = "https://om051105.github.io/deepify/callback.html";

document.getElementById("login-btn").addEventListener("click", () => {
  const scope = "user-top-read";

  const params = new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: redirectUri,
    scope: scope,
    show_dialog: "true"
  });

  const authUrl = `https://accounts.spotify.com/authorize?${params.toString()}`;
  window.location.href = authUrl;
});

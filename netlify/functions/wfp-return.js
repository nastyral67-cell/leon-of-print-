// WayForPay sends the customer back with a POST; a static page cannot accept it, so redirect to the site.
exports.handler = async () => ({
  statusCode: 303,
  headers: { Location: "/?payment=return", "Cache-Control": "no-store" },
  body: "",
});

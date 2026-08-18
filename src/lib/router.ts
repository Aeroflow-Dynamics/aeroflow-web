export function navigate(path: string) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
export function goHomeHash(id: string) {
  const scroll = () => setTimeout(() => document.getElementById(id)?.scrollIntoView({behavior:"smooth", block:"start"}), 30);
  if (window.location.pathname !== "/") { navigate("/#"+id); scroll(); }
  else scroll();
}

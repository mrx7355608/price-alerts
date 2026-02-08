export function Footer() {
  return (
    <footer className="border-t border-border bg-primary/5">
      <div className="mx-auto max-w-3xl px-4 py-4 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Daraz Price Alert. All rights
        reserved.
      </div>
    </footer>
  );
}

import { useState, type FormEvent } from "react";
import { Bell, Link, Phone, DollarSign, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Footer } from "@/components/Footer";

const WEBHOOK_URL =
  "https://n8n.fawad.live/webhook/36c3de4c-d249-4442-9cb6-4a4fd6f36402";

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const url = (form.get("url") as string).trim();
    const price = (form.get("price") as string).trim();
    const phone = (form.get("phone") as string).trim();

    if (!url || !price || !phone) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, price: Number(price), phone }),
      });

      if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
      }

      setSuccess(true);
      formEl.reset();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-svh flex-col">
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="flex w-full max-w-xl flex-col items-center gap-10">
          <div className="text-center">
            <h1 className="text-3xl mb-3 font-bold text-gray-200">
              Price Alerts
            </h1>
            <p className="text-center text-md text-muted-foreground">
              Enter a product URL and we'll alert you when the price
              drops.
            </p>
          </div>

          <div className="w-full space-y-6 rounded-xl border border-border bg-card p-6 shadow-sm">
            {error && (
              <div className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {error}
              </div>
            )}

            {success && (
              <div className="rounded-md bg-primary/10 px-4 py-3 text-sm text-primary">
                Price alert set successfully! We'll notify you when the price
                drops.
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="url">Product URL</Label>
                <div className="relative">
                  <Link className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="url"
                    name="url"
                    type="url"
                    placeholder="https://www.daraz.pk/products/..."
                    className="pl-9"
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="price">Target Price (PKR)</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      min={0}
                      placeholder="1500"
                      className="pl-9"
                      disabled={loading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+92 300 1234567"
                      className="pl-9"
                      disabled={loading}
                    />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full cursor-pointer"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Setting Alert...
                  </>
                ) : (
                  "Set Price Alert"
                )}
              </Button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;

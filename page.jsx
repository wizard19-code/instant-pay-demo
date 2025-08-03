import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function InstantPayDemo() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) return;
    setLoading(true);

    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: value }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Checkout-virhe");
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Virhe maksua luodessa");
    } finally {
      setLoading(false);
    }
  };

  const handleSimulatePayment = () => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) return;

    const employee = +(value * 0.7).toFixed(2);
    const taxes = +(value * 0.25).toFixed(2);
    const platform = +(value * 0.05).toFixed(2);

    setResult({ employee, taxes, platform, total: value });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4">
      <h1 className="text-2xl font-bold mb-4">Reaaliaikainen Palkanjako</h1>

      <Card className="mb-4">
        <CardContent className="p-4 space-y-3">
          <Input
            placeholder="Syötä asiakasmaksu (€)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            type="number"
          />
          <div className="flex gap-2">
            <Button onClick={handleCheckout} disabled={loading}>
              {loading ? "Lähetetään..." : "Maksa Stripe Checkoutissa"}
            </Button>
            <Button variant="outline" onClick={handleSimulatePayment}>
              Simuloi jako ilman maksua
            </Button>
          </div>
        </CardContent>
      </Card>

      {result && (
        <Card>
          <CardContent className="p-4 space-y-2">
            <p><strong>Yhteensä:</strong> €{result.total}</p>
            <p>➡️ Työntekijä saa: €{result.employee}</p>
            <p>🏛️ Verottajalle: €{result.taxes}</p>
            <p>🛠️ Alustan osuus: €{result.platform}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
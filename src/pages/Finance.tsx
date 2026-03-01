import React, {useEffect, useState} from "react";
import Card from "../components/Card";
import {MdPayment} from "react-icons/md";
import {api} from "../api/api";

interface Payment {
    id: number;
    amount: number;
    type: "CHARGE" | "PAYMENT";
    paymentMethod: string;
    transactionDate: string;
    description?: string;
}

const Finance: React.FC = () => {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [balance, setBalance] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchFinance = async () => {
            try {
                // 1️⃣ Fetch student transactions (secured)
                const transactionsRes = await api.get("/finance/me");
                setPayments(transactionsRes.data);

                // 2️⃣ Fetch student balance (secured)
                const balanceRes = await api.get("/finance/me/balance");
                setBalance(balanceRes.data);

            } catch (err: any) {
                console.error("Error fetching finance data:", err);
                setError("Failed to load finance data.");
            } finally {
                setLoading(false);
            }
        };

        fetchFinance();
    }, []);

    if (loading) {
        return <div className="p-6 text-gray-600">Loading finance data...</div>;
    }

    if (error) {
        return <div className="p-6 text-red-600">{error}</div>;
    }

    return (
        <div className="flex flex-col space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Finance</h1>

            {/* Outstanding Balance */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card
                    title="Outstanding Balance"
                    value={`$${balance.toFixed(2)}`}
                    icon={<MdPayment size={30}/>}
                />
            </div>

            {/* Recent Payments */}
            <div className="bg-white shadow rounded-xl p-6">
                <h2 className="text-xl font-semibold text-gray-700 mb-4">
                    Recent Payments
                </h2>

                {payments.length === 0 ? (
                    <p className="text-gray-600">
                        No payments recorded yet.
                    </p>
                ) : (
                    <table className="w-full table-auto border-collapse">
                        <thead>
                        <tr className="bg-gray-100 text-left">
                            <th className="px-4 py-2">Date</th>
                            <th className="px-4 py-2">Description</th>
                            <th className="px-4 py-2">Type</th>
                            <th className="px-4 py-2">Method</th>
                            <th className="px-4 py-2 text-right">Amount</th>
                        </tr>
                        </thead>
                        <tbody>
                        {payments.map((p) => (
                            <tr key={p.id} className="border-t hover:bg-gray-50">
                                <td className="px-4 py-2">
                                    {p.transactionDate.split("T")[0]}
                                </td>

                                <td className="px-4 py-2">
                                    {p.description || "-"}
                                </td>

                                <td className="px-4 py-2">
            <span
                className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    p.type === "PAYMENT"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                }`}
            >
                {p.type}
            </span>
                                </td>

                                <td className="px-4 py-2">
                                    {p.paymentMethod}
                                </td>

                                <td className={`px-4 py-2 text-right font-semibold ${
                                    p.type === "PAYMENT" ? "text-green-600" : "text-red-600"
                                }`}>
                                    {p.type === "PAYMENT" ? "+" : "-"}$
                                    {p.amount.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default Finance;
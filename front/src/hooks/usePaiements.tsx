import { useEffect, useState } from "react";
import api from "../utils/api";
import { useAuth } from "../contexts/AuthContext";

export interface Payment {
  id: string;
  method: "mobile-money" | "cash-on-delivery" | "stripe";
  statut: "initiated" | "pending" | "paid" | "failed" | "refunded";
  amount: number;
  platform_share: number;
  boutique_share: number;
  reference?: string;
  details?: any;
  created_at: string;
}

export function usePayment() {
  const { user } = useAuth();

  const [payment, setPayment] = useState<Payment | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Charger un paiement par ID
  useEffect(() => {
    const fetchPayment = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/api/payment/get-all-payments-by-user`);
        setPayment(res.data.payments);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPayment();
  }, []);

  // Charger tous les paiements
  const fetchAllPayments = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/payments/get-all-payments");
      setPayments(res.data.payments);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Créer un paiement
  const createPayment = async (data: Partial<Payment>) => {
    try {
      const payload = {
        ...data,
        user_id: user?.id,
      };

      const res = await api.post("/api/payments/create-payment", payload);

      // Mettre à jour localement
      setPayments((prev) => [...prev, res.data.payment]);

      return res.data.payment;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  // Mettre à jour un paiement
  const updatePayment = async (id: string, data: Partial<Payment>) => {
    try {
      const res = await api.post(`/api/payments/update-payment/${id}`, data);

      setPayments((prev) =>
        prev.map((p) => (p.id === id ? res.data.payment : p))
      );

      if (payment?.id === id) {
        setPayment(res.data.payment);
      }

      return res.data.payment;
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  // Supprimer un paiement
  const deletePayment = async (id: string) => {
    try {
      await api.post(`/api/payments/delete-payment/${id}`);

      setPayments((prev) => prev.filter((p) => p.id !== id));

      if (payment?.id === id) {
        setPayment(null);
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  return {
    payment,
    payments,
    loading,
    fetchAllPayments,
    createPayment,
    updatePayment,
    deletePayment,
    setPayments,
  };
}

import { useState, useEffect } from "react";
import { DollarSign, CreditCard, Plus, Phone, CheckCircle, XCircle, Clock } from "lucide-react";
import { apiCall, supabase } from "../utils/supabase";

export function FeeManagement() {
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showCardModal, setShowCardModal] = useState(false);
  const [feeRequests, setFeeRequests] = useState<any[]>([]);
  const [linkedCards, setLinkedCards] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [requestForm, setRequestForm] = useState({
    type: "payment_plan",
    reason: "",
    amount: "",
  });

  const [cardForm, setCardForm] = useState({
    cardNumber: "",
    cardHolder: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
    brand: "visa",
    isDefault: false,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const session = await supabase.auth.getSession();
      const userId = session.data.session?.user?.id;

      if (userId) {
        // Load fee requests
        const requestsData = await apiCall(`/fee-requests/${userId}`);
        setFeeRequests(requestsData.requests || []);

        // Load student data for linked cards
        const studentData = await apiCall(`/student/${userId}`);
        setLinkedCards(studentData.student?.linkedCards || []);
      }
    } catch (error) {
      console.error("Error loading data:", error);
    }
  };

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await apiCall("/fee-request", {
        method: "POST",
        body: JSON.stringify(requestForm),
      });

      alert("Fee request submitted! A call center agent will contact you shortly.");
      setShowRequestModal(false);
      setRequestForm({ type: "payment_plan", reason: "", amount: "" });
      loadData();
    } catch (error: any) {
      alert(error.message || "Failed to submit request");
    } finally {
      setLoading(false);
    }
  };

  const handleLinkCard = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await apiCall("/link-card", {
        method: "POST",
        body: JSON.stringify(cardForm),
      });

      alert("Card linked successfully!");
      setShowCardModal(false);
      setCardForm({
        cardNumber: "",
        cardHolder: "",
        expiryMonth: "",
        expiryYear: "",
        cvv: "",
        brand: "visa",
        isDefault: false,
      });
      loadData();
    } catch (error: any) {
      alert(error.message || "Failed to link card");
    } finally {
      setLoading(false);
    }
  };

  const requestTypeLabels = {
    payment_plan: "Payment Plan Change",
    financial_aid: "Financial Aid Application",
    fee_waiver: "Fee Waiver Request",
    installment: "Installment Plan",
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Fee Management</h1>
        <p className="text-gray-600">
          Manage your payments, linked cards, and financing options
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">R 12,500</p>
              <p className="text-sm text-gray-600">Outstanding Balance</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-lg">
              <CreditCard className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{linkedCards.length}</p>
              <p className="text-sm text-gray-600">Linked Cards</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Phone className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{feeRequests.length}</p>
              <p className="text-sm text-gray-600">Active Requests</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => setShowRequestModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          Request Financing Change
        </button>
        <button
          onClick={() => setShowCardModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
        >
          <CreditCard className="w-4 h-4" />
          Link Payment Card
        </button>
      </div>

      {/* Linked Cards */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Methods</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {linkedCards.length > 0 ? (
            linkedCards.map((card) => (
              <div
                key={card.id}
                className="border border-gray-200 rounded-lg p-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white"
              >
                <div className="flex justify-between items-start mb-4">
                  <p className="text-sm opacity-75">{card.brand.toUpperCase()}</p>
                  {card.isDefault && (
                    <span className="px-2 py-1 bg-white bg-opacity-20 rounded text-xs">
                      Default
                    </span>
                  )}
                </div>
                <p className="text-xl font-mono mb-4">•••• •••• •••• {card.last4}</p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs opacity-75">Expires</p>
                    <p className="font-medium">
                      {card.expiryMonth}/{card.expiryYear}
                    </p>
                  </div>
                  <button className="text-sm hover:underline">Remove</button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 text-center py-8 text-gray-600">
              No payment methods linked yet
            </div>
          )}
        </div>
      </div>

      {/* Fee Requests */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Financing Change Requests</h2>
        <div className="space-y-4">
          {feeRequests.length > 0 ? (
            feeRequests.map((request) => (
              <div
                key={request.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-gray-900">
                        {requestTypeLabels[request.type as keyof typeof requestTypeLabels] || request.type}
                      </h3>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          request.status === "approved"
                            ? "bg-green-100 text-green-800"
                            : request.status === "rejected"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {request.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{request.reason}</p>
                    {request.amount && (
                      <p className="text-sm text-gray-600">Amount: R {request.amount}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-2">
                      Submitted: {new Date(request.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="ml-4">
                    {request.status === "pending" && (
                      <Clock className="w-6 h-6 text-yellow-600" />
                    )}
                    {request.status === "approved" && (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    )}
                    {request.status === "rejected" && (
                      <XCircle className="w-6 h-6 text-red-600" />
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-600">
              No financing requests yet
            </div>
          )}
        </div>
      </div>

      {/* Call Center Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <Phone className="w-6 h-6 text-blue-600 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-2">Need Help?</h3>
            <p className="text-sm text-blue-800 mb-3">
              Our call center agents are available to assist you with financing options and
              payment plans.
            </p>
            <p className="text-sm font-semibold text-blue-900">
              Call: 0800 123 456 | Email: fees@wazewayikhanda.ac.za
            </p>
          </div>
        </div>
      </div>

      {/* Request Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Request Financing Change</h3>
            <form onSubmit={handleSubmitRequest} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Request Type
                </label>
                <select
                  value={requestForm.type}
                  onChange={(e) => setRequestForm({ ...requestForm, type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="payment_plan">Payment Plan Change</option>
                  <option value="financial_aid">Financial Aid Application</option>
                  <option value="fee_waiver">Fee Waiver Request</option>
                  <option value="installment">Installment Plan</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount (Optional)
                </label>
                <input
                  type="number"
                  value={requestForm.amount}
                  onChange={(e) => setRequestForm({ ...requestForm, amount: e.target.value })}
                  placeholder="R 0.00"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason for Request
                </label>
                <textarea
                  value={requestForm.reason}
                  onChange={(e) => setRequestForm({ ...requestForm, reason: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
                >
                  {loading ? "Submitting..." : "Submit Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Card Modal */}
      {showCardModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Link Payment Card</h3>
            <form onSubmit={handleLinkCard} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Number
                </label>
                <input
                  type="text"
                  value={cardForm.cardNumber}
                  onChange={(e) => setCardForm({ ...cardForm, cardNumber: e.target.value })}
                  placeholder="1234 5678 9012 3456"
                  maxLength={16}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Holder Name
                </label>
                <input
                  type="text"
                  value={cardForm.cardHolder}
                  onChange={(e) => setCardForm({ ...cardForm, cardHolder: e.target.value })}
                  placeholder="John Doe"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Month
                  </label>
                  <input
                    type="text"
                    value={cardForm.expiryMonth}
                    onChange={(e) => setCardForm({ ...cardForm, expiryMonth: e.target.value })}
                    placeholder="MM"
                    maxLength={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Year
                  </label>
                  <input
                    type="text"
                    value={cardForm.expiryYear}
                    onChange={(e) => setCardForm({ ...cardForm, expiryYear: e.target.value })}
                    placeholder="YY"
                    maxLength={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    value={cardForm.cvv}
                    onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value })}
                    placeholder="123"
                    maxLength={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={cardForm.isDefault}
                    onChange={(e) => setCardForm({ ...cardForm, isDefault: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-gray-700">Set as default payment method</span>
                </label>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowCardModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-400"
                >
                  {loading ? "Adding..." : "Link Card"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

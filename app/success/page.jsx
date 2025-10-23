export default function SuccessPage() {
  return (
    <div className="text-center py-12">
      <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-8 max-w-md mx-auto">
        <div className="flex items-center justify-center">
          <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="font-medium">Payment Successful!</span>
        </div>
      </div>
      
      <h1 className="text-3xl font-bold text-gray-900 mb-4">
        Thank You for Your Purchase!
      </h1>
      
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        Your order has been processed successfully. You will receive a confirmation email shortly.
      </p>
      
      <a
        href="/"
        className="inline-block bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-medium"
      >
        Continue Shopping
      </a>
    </div>
  );
}

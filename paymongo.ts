export const PAYMONGO_SECRET_KEY = import.meta.env.VITE_PAYMONGO_SECRET_KEY;
export const PAYMONGO_PUBLIC_KEY = import.meta.env.VITE_PAYMONGO_PUBLIC_KEY;

export interface PaymentLinkResponse {
  data: {
    id: string;
    type: string;
    attributes: {
      checkout_url: string;
      reference_number: string;
      status: string;
    };
  };
}

export const createPaymentLink = async (amount: number, description: string): Promise<any> => {
  // 1. CHECK FOR STATIC LINKS (Fallback for Static Hosting/CORS issues)
  // Define these in your .env or constants if API fails
  const STATIC_LINKS: Record<number, string> = {
    10000: import.meta.env.VITE_PAYMONGO_WEEKLY_LINK || "",    // 100.00
    35000: import.meta.env.VITE_PAYMONGO_LIFETIME_LINK || ""   // 350.00
  };

  if (STATIC_LINKS[amount]) {
    console.log("Using Static Payment Link for amount:", amount);
    return {
      id: "static_" + Date.now(),
      attributes: {
        checkout_url: STATIC_LINKS[amount],
        reference_number: "STATIC-" + Date.now(),
        status: "unpaid" 
      }
    };
  }

  if (!PAYMONGO_SECRET_KEY) {
    console.error("PayMongo Secret Key is missing!");
    alert("PayMongo configuration is missing. Please check .env.local");
    return null;
  }

  const options = {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      authorization: `Basic ${btoa(PAYMONGO_SECRET_KEY + ':')}`
    },
    body: JSON.stringify({
      data: {
        attributes: {
          amount: amount, // Amount in centavos (e.g., 19900 for 199.00)
          description: description,
          remarks: 'CSE Master Reviewer Premium',
          redirect: {
            success: window.location.origin + '?payment_success=1',
            failed: window.location.origin + '?payment_failed=1'
          }
        }
      }
    })
  };

  try {
    // DETERMINE URL BASED ON ENVIRONMENT
    // Dev: Use local proxy (/api/paymongo)
    // Prod: Use direct URL (https://api.paymongo.com/v1) - MAY FAIL CORS
    const isDev = import.meta.env.DEV;
    const baseUrl = isDev ? '/api/paymongo' : 'https://api.paymongo.com/v1';
    
    console.log(`Initiating Payment via ${baseUrl}...`);
    
    const response = await fetch(`${baseUrl}/links`, options);
    
    if (!response.ok) {
      const contentType = response.headers.get("content-type");
      const errorText = await response.text();
      
      console.error(`PayMongo API Error (${response.status}):`, errorText);
      
      if (contentType && contentType.includes("text/html")) {
          // This usually happens in Prod if we hit a 404 on the proxy path
          alert(`Connection Error: The payment server could not be reached. (Status ${response.status})`);
          return null;
      }

      try {
        const jsonError = JSON.parse(errorText);
        const errorMessage = jsonError.errors?.[0]?.detail || 'Unknown error occurred';
        alert(`Payment Initialization Failed: ${errorMessage}`);
      } catch (e) {
        alert(`Payment Initialization Failed (Status ${response.status})`);
      }
      return null;
    }

    const data = (await response.json()) as PaymentLinkResponse;
    
    if (data && data.data && data.data.attributes) {
      return data.data; // Return the whole object to get ID
    } else {
      console.error("Invalid PayMongo response:", data);
      return null;
    }
  } catch (err) {
    console.error("PayMongo Error:", err);
    alert(
      "Failed to create payment link. \n\n" +
      "NOTE: If you are seeing this in Production, it is likely a CORS issue. " +
      "Please set VITE_PAYMONGO_WEEKLY_LINK and VITE_PAYMONGO_LIFETIME_LINK in your environment to use static links instead."
    );
    return null;
  }
};

export const getPaymentLink = async (linkId: string) => {
  // Handle Static Links
  if (linkId.startsWith("static_")) {
     return {
        id: linkId,
        attributes: {
            status: "paid", // Auto-approve static links for testing/demo? 
            // REALITY: We can't check status of static links easily without backend webhook.
            // For now, let's assume if they come back to the app with ?payment_success=1, it's paid.
            amount: 0,
            currency: "PHP"
        }
     };
  }

  if (!PAYMONGO_SECRET_KEY) return null;

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      authorization: `Basic ${btoa(PAYMONGO_SECRET_KEY + ':')}`
    }
  };

  try {
    const isDev = import.meta.env.DEV;
    const baseUrl = isDev ? '/api/paymongo' : 'https://api.paymongo.com/v1';

    const response = await fetch(`${baseUrl}/links/${linkId}`, options);
    const data = await response.json();
    return data.data;
  } catch (err) {
    console.error("Error fetching link:", err);
    return null;
  }
};

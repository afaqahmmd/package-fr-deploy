import { fetchInstance } from "@/src/lib/api-client";

// Helper: structured error logging
function logError(
  operation: string,
  status: number | null,
  data: unknown,
  error: Error
) {
  console.error(`[Wishlist API] ${operation} failed:`, {
    status,
    errorMessage: error.message,
    errorStack: error.stack,
    responseData: data,
    timestamp: new Date().toISOString(),
  });
}

// Helper: structured success logging
function logSuccess(operation: string, status: number, data?: unknown) {
  console.log(`[Wishlist API] ${operation} success:`, {
    status,
    data,
    timestamp: new Date().toISOString(),
  });
}

export async function getWishlists(token?: string) {
  try {
    const result = await fetchInstance<unknown>(`/wishlists/`, {
      method: "GET",
      headers: {
        accept: "application/json",
      },
      token,
    });

    if (result.status >= 400) {
      logError("GET /wishlists", result.status, result.data, new Error("API returned error status"));
      return result;
    }

    logSuccess("GET /wishlists", result.status, result.data);
    return result;
  } catch (error) {
    logError("GET /wishlists", null, null, error instanceof Error ? error : new Error(String(error)));
    throw error;
  }
}

export async function addWishlists(product_uuids: string[], token?: string) {

  console.log("adding product_uuids in api", product_uuids);
  try {
    const body = { product_uuids };
    const result = await fetchInstance<unknown>(`/wishlists/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      token,
    });

    if (result.status >= 400) {
      logError(
        `POST /wishlists (${product_uuids.length} products)`,
        result.status,
        result.data,
        new Error("API returned error status")
      );
      return result;
    }

    logSuccess(`POST /wishlists (${product_uuids.length} products)`, result.status, result.data);
    return result;
  } catch (error) {
    logError(
      `POST /wishlists (${product_uuids.length} products)`,
      null,
      null,
      error instanceof Error ? error : new Error(String(error))
    );
    throw error;
  }
}

export async function deleteAllWishlists(token?: string) {
  try {
    const result = await fetchInstance<unknown>(`/wishlists/`, {
      method: "DELETE",
      token,
    });

    if (result.status >= 400) {
      logError("DELETE /wishlists (all)", result.status, result.data, new Error("API returned error status"));
      return result;
    }

    logSuccess("DELETE /wishlists (all)", result.status, result.data);
    return result;
  } catch (error) {
    logError("DELETE /wishlists (all)", null, null, error instanceof Error ? error : new Error(String(error)));
    throw error;
  }
}

export async function deleteWishlistProduct(
  product_uuid: string,
  token?: string
) {
  try {
    const result = await fetchInstance<unknown>(`/wishlists/delete-product/${product_uuid}/`, {
      method: "DELETE",
      token,
    });

    if (result.status >= 400) {
      logError(
        `DELETE /wishlists/delete-product/${product_uuid}`,
        result.status,
        result.data,
        new Error("API returned error status")
      );
      return result;
    }

    logSuccess(`DELETE /wishlists/delete-product/${product_uuid}`, result.status, result.data);
    return result;
  } catch (error) {
    logError(
      `DELETE /wishlists/delete-product/${product_uuid}`,
      null,
      null,
      error instanceof Error ? error : new Error(String(error))
    );
    throw error;
  }
}

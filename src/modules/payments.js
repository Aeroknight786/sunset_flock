export async function runHostedPayment({
  initiatePath,
  initiateBody,
  capturePath,
  auth,
  guestToken,
  apiRequest,
}) {
  const initiation = await apiRequest(initiatePath, {
    method: 'POST',
    body: initiateBody,
    auth,
    guestToken,
  });

  await apiRequest(capturePath, {
    method: 'POST',
    body: {
      queueEntryId: initiateBody?.queueEntryId,
      orderId: initiateBody?.orderId,
      paymentOrderId: initiation.orderId,
      paymentId: `pay_${Date.now()}`,
      paymentSignature: 'local_static_capture',
    },
    auth,
    guestToken,
  });

  return initiation;
}

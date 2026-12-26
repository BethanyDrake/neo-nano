import { toast } from "react-toastify";

export const networkErrorToast = (message: string) =>
  toast(
    <div>
      <strong>Error: {message}</strong>
      <p>Refresh the page or check your internet connection before trying again. </p>
    </div>,
    { position: 'bottom-center', hideProgressBar: true, type: 'error', closeOnClick: true, autoClose: false },
  )

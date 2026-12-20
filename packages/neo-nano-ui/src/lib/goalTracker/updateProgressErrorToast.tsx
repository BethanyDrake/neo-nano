import { toast } from "react-toastify";

export const updateProgressErrorToast = ()=> toast(
        <div>
          <strong>Error: failed to update progress.</strong>
          <p>Refresh the page or check your internet connection before trying again. </p>
        </div>,
        { position: 'bottom-center', hideProgressBar: true, type: 'error', closeOnClick: true, autoClose: false },
      )
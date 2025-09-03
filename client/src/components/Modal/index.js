import React, { useEffect } from "react";

const Modal = ({
  onClose,
  onConfirm,
  contentMessage,
  contentCancel,
  contentConfirmation,
}) => {
  useEffect(() => {
    return () => {};
  }, [contentMessage]);

  return (
    <div id="modal" className="modal">
      <div className="modal-content">
        <div id="message" className="message">
          {contentMessage}
        </div>
        {contentCancel && (
          <div id="cancel" className="cancel">
            <span
              onClick={() => {
                onClose(false);
              }}
            >
              {contentCancel}
            </span>
          </div>
        )}
        {contentConfirmation && (
          <span
            id="confirmation"
            className="confirmation"
            onClick={() => {
              if (onConfirm) onConfirm();
              onClose(true);
            }}
          >
            {contentConfirmation}
          </span>
        )}
      </div>
    </div>
  );
};

export default Modal;

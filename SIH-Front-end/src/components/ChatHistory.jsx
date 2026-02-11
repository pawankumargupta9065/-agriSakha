import React from "react";

const ChatHistory = ({ history }) => {
  return (
    <div className="bg-gray-100 p-4 rounded-lg h-[400px] overflow-y-auto mb-4 shadow">
      {history.map((item) => (
        <div key={item._id} className="mb-3">
          {/* User Question */}
          <div className="flex justify-start">
            <div className="bg-blue-500 text-white p-2 rounded-lg max-w-[70%]">
              <strong>You:</strong> {item.question}
            </div>
          </div>
          {/* AI Answer */}
          <div className="flex justify-end mt-1">
            <div className="bg-green-500 text-white p-2 rounded-lg max-w-[70%]">
              <strong>AI:</strong> {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatHistory;

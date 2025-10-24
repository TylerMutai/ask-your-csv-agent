"use client";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface MessageListProps {
  messages: Message[];
  isLoading: boolean;
}

export default function MessageList({messages, isLoading}: MessageListProps) {
  return (
    <>
      {messages.map((message, index) => (
        <div
          key={message.id}
          className={`flex animate-in fade-in slide-in-from-bottom-2 duration-300 ${
            message.role === "user" ? "justify-end" : "justify-start"
          }`}
        >
          <div
            className={`max-w-xs sm:max-w-md lg:max-w-lg xl:max-w-xl px-4 py-3 rounded-2xl transition-all duration-200 ${
              message.role === "user"
                ? "bg-primary text-primary-foreground rounded-br-none"
                : "bg-muted text-foreground rounded-bl-none border border-border"
            }`}
          >
            <p className="text-sm sm:text-base leading-relaxed whitespace-pre-line">{message.content}</p>
            <p
              className={`text-xs mt-2 ${
                message.role === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
              }`}
            >
              {message.timestamp.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>
      ))}

      {isLoading && (
        <div className="flex justify-start animate-in fade-in">
          <div className="bg-muted text-foreground rounded-2xl rounded-bl-none px-4 py-3 border border-border">
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"/>
              <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-100"/>
              <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce delay-200"/>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

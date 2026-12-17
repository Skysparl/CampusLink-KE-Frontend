
import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import Spinner from '../components/ui/Spinner';

function MessagesInner() {
  const { user } = useAuth();
  const { push } = useToast();

  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let mounted = true;

    api.users.search({})
      .then((data) => {
        if (mounted) {
          setStudents(data.filter((student) => student.id !== user?.id));
        }
      })
      .catch((error) => {
        if (mounted) push(error.message || 'Could not load students.', 'error');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [user?.id, push]);

  useEffect(() => {
    if (!selectedStudent || !user) return;

    let mounted = true;

    const conversationId = [user.id, selectedStudent.id].sort().join('_');

    api.messages.list(conversationId)
      .then((data) => {
        if (mounted) setMessages(data);
      })
      .catch((error) => {
        if (mounted) push(error.message || 'Could not load messages.', 'error');
      });

    return () => {
      mounted = false;
    };
  }, [selectedStudent, user, push]);

  const sendMessage = async (event) => {
    event.preventDefault();

    if (!messageText.trim() || !selectedStudent || !user) return;

    const conversationId = [user.id, selectedStudent.id].sort().join('_');

    const payload = {
      conversationId,
      senderId: user.id,
      receiverId: selectedStudent.id,
      content: messageText.trim(),
    };

    setSending(true);

    try {
      const newMessage = await api.messages.send(payload);
      setMessages((previous) => [...previous, newMessage]);
      setMessageText('');
    } catch (error) {
      push(error.message || 'Could not send message.', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="mb-2 text-xl font-semibold text-primary-800">
        Messages
      </h1>

      <p className="mb-5 text-sm text-ink-muted">
        Connect and chat with other students.
      </p>

      {loading ? (
        <Spinner label="Loading students..." />
      ) : (
        <div className="grid min-h-[500px] gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm md:grid-cols-3">
          <div className="border-b border-gray-200 pb-4 md:border-b-0 md:border-r md:pr-4">
            <h2 className="mb-3 font-semibold text-primary-800">
              Students
            </h2>

            {students.length === 0 ? (
              <p className="text-sm text-ink-muted">
                No other students found.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {students.map((student) => (
                  <button
                    key={student.id}
                    type="button"
                    onClick={() => setSelectedStudent(student)}
                    className={`rounded-lg p-3 text-left transition ${
                      selectedStudent?.id === student.id
                        ? 'bg-primary-100 text-primary-800'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <p className="font-medium">{student.fullName}</p>
                    <p className="text-xs text-ink-muted">
                      {student.school}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col md:col-span-2">
            {selectedStudent ? (
              <>
                <div className="border-b border-gray-200 pb-3">
                  <h2 className="font-semibold text-primary-800">
                    {selectedStudent.fullName}
                  </h2>
                  <p className="text-xs text-ink-muted">
                    {selectedStudent.school}
                  </p>
                </div>

                <div className="flex flex-1 flex-col gap-3 overflow-y-auto py-4">
                  {messages.length === 0 ? (
                    <p className="m-auto text-center text-sm text-ink-muted">
                      No messages yet. Start the conversation!
                    </p>
                  ) : (
                    messages.map((message) => (
                      <div
                        key={message.id}
                        className={`max-w-[80%] rounded-xl p-3 text-sm ${
                          message.senderId === user.id
                            ? 'ml-auto bg-primary-700 text-white'
                            : 'mr-auto bg-gray-100 text-gray-800'
                        }`}
                      >
                        {message.content}
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={sendMessage} className="flex gap-2 border-t border-gray-200 pt-3">
                  <input
                    type="text"
                    value={messageText}
                    onChange={(event) => setMessageText(event.target.value)}
                    placeholder="Write a message..."
                    className="min-w-0 flex-1 rounded-lg border border-gray-300 p-3 text-sm"
                  />

                  <button
                    type="submit"
                    disabled={sending || !messageText.trim()}
                    className="rounded-lg bg-primary-700 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
                  >
                    {sending ? 'Sending...' : 'Send'}
                  </button>
                </form>
              </>
            ) : (
              <div className="m-auto text-center">
                <h2 className="font-semibold text-primary-800">
                  Your messages
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  Select a student to start chatting.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// The server has no messaging yet, so the real app shows a notice instead of a broken page.
export default function Messages() {
  if (!api.isMock) {
    return (
      <div className="mx-auto max-w-5xl">
        <h1 className="text-xl font-semibold text-primary-800">Messages</h1>
        <p className="mt-2 text-sm text-ink-muted">
          Direct messages are coming soon.
        </p>
      </div>
    );
  }
  return <MessagesInner />;
}


import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useToast } from '../hooks/useToast';
import Spinner from '../components/ui/Spinner';

export default function Discover() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const { push } = useToast();

  useEffect(() => {
    let mounted = true;

    setLoading(true);

    api.users.search({ q: search })
      .then((data) => {
        if (mounted) setStudents(data);
      })
      .catch((err) => {
        if (mounted) {
          push(err.message || 'Could not load students', 'error');
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [search, push]);

  return (
    <div className="mx-auto max-w-4xl flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-primary-800">
        Discover Students
      </h1>

      <p className="text-ink-muted text-sm">
        Find students and connect with your campus community.
      </p>

      <input
        type="search"
        placeholder="Search by name or skill..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="w-full rounded-lg border border-gray-300 p-3"
      />

      {loading ? (
        <Spinner label="Loading students..." />
      ) : students.length === 0 ? (
        <p className="text-ink-muted text-sm">
          No students found. Try another search.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {students.map((student) => (
            <div
              key={student.id}
              className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
            >
              <h2 className="font-semibold text-primary-800">
                {student.fullName}
              </h2>

              <p className="text-sm text-ink-muted">
                {student.school}
              </p>

              <p className="mt-2 text-sm">
                Course: {student.course}
              </p>

              <p className="text-sm">
                Year: {student.yearOfStudy}
              </p>

              <p className="mt-2 text-sm font-medium">
                Skills:
              </p>

              <div className="flex flex-wrap gap-2">
                {student.skills?.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

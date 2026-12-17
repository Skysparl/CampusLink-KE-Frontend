
import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useToast } from '../hooks/useToast';
import Spinner from '../components/ui/Spinner';

export default function Opportunities() {
  const [opportunities, setOpportunities] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const { push } = useToast();

  useEffect(() => {
    let mounted = true;

    api.opportunities.list()
      .then((data) => {
        if (mounted) setOpportunities(data);
      })
      .catch((error) => {
        if (mounted) push(error.message || 'Could not load opportunities.', 'error');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [push]);

  const filteredOpportunities = opportunities.filter((opportunity) => {
    const matchesSearch =
      opportunity.title.toLowerCase().includes(search.toLowerCase()) ||
      opportunity.organization.toLowerCase().includes(search.toLowerCase()) ||
      (opportunity.tags || []).some((tag) =>
        tag.toLowerCase().includes(search.toLowerCase())
      );

    const matchesFilter = filter === 'all' || opportunity.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-xl font-semibold text-primary-800">
        Opportunities
      </h1>

      <p className="mb-5 mt-2 text-sm text-ink-muted">
        Discover internships, scholarships, and events to grow your future.
      </p>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search opportunities..."
          className="w-full rounded-lg border border-gray-300 p-3 sm:flex-1"
        />

        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="rounded-lg border border-gray-300 p-3"
        >
          <option value="all">All opportunities</option>
          <option value="internship">Internships</option>
          <option value="scholarship">Scholarships</option>
          <option value="hackathon">Hackathons</option>
        </select>
      </div>

      {loading ? (
        <Spinner label="Loading opportunities..." />
      ) : filteredOpportunities.length === 0 ? (
        <p className="rounded-lg bg-white p-6 text-center text-sm text-ink-muted">
          No opportunities found. Try another search or filter.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredOpportunities.map((opportunity) => (
            <article
              key={opportunity.id}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-medium capitalize text-primary-800">
                  {opportunity.type}
                </span>

                {opportunity.verified && (
                  <span className="text-xs font-medium text-green-700">
                    ✓ Verified
                  </span>
                )}
              </div>

              <h2 className="text-lg font-semibold text-primary-800">
                {opportunity.title}
              </h2>

              <p className="mt-1 text-sm font-medium text-gray-700">
                {opportunity.organization}
              </p>

              <p className="mt-3 text-sm text-ink-muted">
                {opportunity.description}
              </p>

              <div className="mt-4 space-y-2 text-sm">
                <p>
                  <strong>Location:</strong> {opportunity.location}
                </p>
                <p>
                  <strong>Deadline:</strong> {opportunity.deadline}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {(opportunity.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <a
                href={opportunity.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block rounded-lg bg-primary-700 px-4 py-2 text-sm font-medium text-white hover:bg-primary-800"
              >
                View application
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

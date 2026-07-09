import { useEffect, useMemo, useState } from "react";

import resourceService from "../../dashboard/services/resource.service";
import type { Resource } from "../../dashboard/services/resource.service";

export function useResources() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadResources = async () => {
    try {
      setLoading(true);
      setError("");

      const data =
        await resourceService.getResources();

      setResources(data);
    } catch {
      setError("Failed to load resources.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResources();
  }, []);

  const filteredResources = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return resources;

    return resources.filter(
      (resource) =>
        resource.provider
          .toLowerCase()
          .includes(query) ||
        resource.instance_type
          .toLowerCase()
          .includes(query)
    );
  }, [resources, search]);

  const totalMonthlyCost = useMemo(
    () =>
      resources.reduce(
        (sum, resource) =>
          sum + resource.monthly_cost,
        0
      ),
    [resources]
  );

  const averageCpu = useMemo(() => {
    if (resources.length === 0) return 0;

    return (
      resources.reduce(
        (sum, resource) =>
          sum + resource.cpu_percent,
        0
      ) / resources.length
    );
  }, [resources]);

  const averageRam = useMemo(() => {
    if (resources.length === 0) return 0;

    return (
      resources.reduce(
        (sum, resource) =>
          sum + resource.ram_percent,
        0
      ) / resources.length
    );
  }, [resources]);

  return {
    resources: filteredResources,
    loading,
    error,
    refresh: loadResources,

    search,
    setSearch,

    totalResources: resources.length,
    totalMonthlyCost,
    averageCpu,
    averageRam,
  };
}
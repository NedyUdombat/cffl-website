import { type UseQueryResult, useQuery } from "@tanstack/react-query";
import { defineQuery } from "next-sanity";
import { client } from "@/sanity/lib/client";
import type { COMPETITION_QUERY_RESULT } from "../../../sanity.types";

const COMPETITION_QUERY = defineQuery(`*[_type == "competition" && slug.current == $slug][0] {
  _id,
  name,
  slug,
  season,
  type,
  format,
  gender,
  startDate,
  endDate,
  status,
  "logo": logo.asset->url,
  isDefault
}`);

const useFetchSingleCompetition = ({ slug, id }: { slug: string; id: string }) => {
  const {
    data,
    isPending,
    isError,
    error,
    refetch,
  }: UseQueryResult<COMPETITION_QUERY_RESULT, Error> = useQuery<COMPETITION_QUERY_RESULT, Error>({
    queryKey: ["single-competition", slug],
    queryFn: () => client.fetch(COMPETITION_QUERY, { slug, id }),
    refetchOnWindowFocus: false,
    enabled: !!slug || !!id,
  });

  return {
    singleCompetition: data,
    isPending,
    isError,
    error,
    refetch,
  };
};

export default useFetchSingleCompetition;

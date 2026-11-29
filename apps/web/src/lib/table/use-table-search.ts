import { useNavigate } from "@tanstack/react-router";
import { type PaginationState, type SortingState, type Updater, functionalUpdate } from "@tanstack/react-table";

import {
  type PageSearch,
  type SortSearch,
  fromPaginationState,
  fromSortingState,
  toPaginationState,
  toSortingState
} from "@/lib/table/search";

// A server-driven table keeps its page and sort in the URL, so this is the one
// place that translates between the table's state and the route's search
// params. Any other param the route declares can be written through
// `replaceSearch`, which is how a filter or a search box updates the URL.
export function useTableSearch<TSearch extends PageSearch & SortSearch<string>>(search: TSearch) {
  const navigate = useNavigate();

  const pagination = toPaginationState(search);
  const sorting = toSortingState(search);

  // `useNavigate()` outside a route can't know which search schema applies, and
  // this hook is generic over the caller's. The cast only crosses that gap.
  async function writeSearch(next: object) {
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    return navigate({ replace: true, search: ((previous: object) => ({ ...previous, ...next })) as never });
  }

  async function replaceSearch(next: Partial<TSearch>) {
    return writeSearch(next);
  }

  function onPaginationChange(updater: Updater<PaginationState>) {
    void writeSearch(fromPaginationState(functionalUpdate(updater, pagination)));
  }

  // Clearing a column's sort drops both params, rather than writing an empty
  // one.
  function onSortingChange(updater: Updater<SortingState>) {
    const [next] = functionalUpdate(updater, sorting);
    const sort = next ? fromSortingState(next) : { offset: 0, order: undefined, sort: undefined };
    void writeSearch(sort);
  }

  return { onPaginationChange, onSortingChange, pagination, replaceSearch, sorting };
}

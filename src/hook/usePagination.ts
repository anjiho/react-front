import { useMemo } from "react";

interface UsePaginationProps {
    totalCount: number;    // 전체 데이터 수
    currentPage: number;   // 현재 페이지
    pageSize: number;      // 페이지당 아이템 수
    siblingCount?: number; // 현재 페이지 양옆으로 몇 개 보여줄지
};

export const usePagination = ({
    totalCount,
    currentPage,
    pageSize,
    siblingCount = 1,} : UsePaginationProps) => {

    return useMemo(() => {
        const totalPageCount = Math.ceil(totalCount / pageSize);

        const totalPageNumbers = siblingCount + 5;

        // 페이지 개수가 충분히 작으면 그냥 1부터 끝까지 보여줌
        if (totalPageNumbers >= totalPageCount) {
        return Array.from({ length: totalPageCount }, (_, i) => i + 1);
        }

        const leftSiblingIndex = Math.max(currentPage - siblingCount, 1);
        const rightSiblingIndex = Math.min(
        currentPage + siblingCount,
        totalPageCount
        );

        const shouldShowLeftDots = leftSiblingIndex > 2;
        const shouldShowRightDots = rightSiblingIndex < totalPageCount - 2;

        const DOTS = "...";

        // 1) 왼쪽에 ... 필요 + 오른쪽 전체 숫자
        if (!shouldShowLeftDots && shouldShowRightDots) {
        const leftRange = Array.from(
            { length: 3 + 2 * siblingCount },
            (_, i) => i + 1
        );
        return [...leftRange, DOTS, totalPageCount];
        }

        // 2) 오른쪽에 ... 필요 + 왼쪽 전체 숫자
        if (shouldShowLeftDots && !shouldShowRightDots) {
        const rightRange = Array.from(
            { length: 3 + 2 * siblingCount },
            (_, i) => totalPageCount - (3 + 2 * siblingCount) + 1 + i
        );
        return [1, DOTS, ...rightRange];
        }

        // 3) 양쪽에 ... 필요한 경우
        if (shouldShowLeftDots && shouldShowRightDots) {
        const middleRange = Array.from(
            { length: rightSiblingIndex - leftSiblingIndex + 1 },
            (_, i) => leftSiblingIndex + i
        );

        return [1, DOTS, ...middleRange, DOTS, totalPageCount];
        }

        return [];
    }, [totalCount, currentPage, pageSize, siblingCount]);
}
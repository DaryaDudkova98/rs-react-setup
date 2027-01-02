import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getUser, getRepo } from '../../api/github';
import { useSearchStore } from '../../store/searchStore';
import { getErrorMessage } from '../../utils/errorMessage';
import { DetailContent } from './DetailContent';
import { Spinner } from '../Spinner/Spinner';
import CloseIcon from '../../assets/images/close-circle.svg?react';
import './DetailModal.css';

function DetailModalBody({
  isLoading,
  isError,
  error,
  data,
  onClose,
}: {
  isLoading: boolean;
  isError: boolean;
  error: unknown;
  data: Parameters<typeof DetailContent>[0]['data'] | undefined;
  onClose: () => void;
}) {
  return (
    <>
      <button type="button" className="detail-modal__close" aria-label="Close" onClick={onClose}>
        <CloseIcon width={20} height={20} aria-hidden="true" />
      </button>

      {isLoading && <Spinner size={48} />}

      {isError && <p className="detail-modal__error">{getErrorMessage(error)}</p>}

      {data && <DetailContent data={data} />}
    </>
  );
}

export function DetailModal() {
  const { selectedItem, isDetailOpen, closeDetail } = useSearchStore();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const user = selectedItem?.type === 'user' ? selectedItem : null;
  const repo = selectedItem?.type === 'repo' ? selectedItem : null;

  const userQuery = useQuery({
    queryKey: ['detailUser', user?.username ?? ''],
    queryFn: () => getUser(user?.username ?? ''),
    enabled: isDetailOpen && user !== null,
  });

  const repoQuery = useQuery({
    queryKey: ['detailRepo', repo?.owner ?? '', repo?.name ?? ''],
    queryFn: () => getRepo(repo?.owner ?? '', repo?.name ?? ''),
    enabled: isDetailOpen && repo !== null,
  });

  useDialogOpen(dialogRef, isDetailOpen);
  useDialogCancel(dialogRef, closeDetail);
  useBodyScrollLock(isDetailOpen);

  const query = user ? userQuery : repoQuery;
  const { data, isLoading, isError, error } = query;

  return (
    <dialog
      ref={dialogRef}
      className="detail-modal"
      aria-label={user ? 'User details' : 'Repository details'}
    >
      {isDetailOpen && selectedItem && (
        <DetailModalBody
          isLoading={isLoading}
          isError={isError}
          error={error}
          data={data}
          onClose={closeDetail}
        />
      )}
    </dialog>
  );
}

function useDialogOpen(ref: React.RefObject<HTMLDialogElement | null>, isOpen: boolean) {
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [ref, isOpen]);
}

function useDialogCancel(ref: React.RefObject<HTMLDialogElement | null>, onCancel: () => void) {
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handler = (e: Event) => {
      e.preventDefault();
      onCancel();
    };
    dialog.addEventListener('cancel', handler);
    return () => dialog.removeEventListener('cancel', handler);
  }, [ref, onCancel]);
}

function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
    };
  }, [locked]);
}

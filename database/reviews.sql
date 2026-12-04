-- Run once in the connected Postgres database before enabling review submissions.
CREATE TABLE IF NOT EXISTS public_reviews (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(60) NOT NULL,
  body VARCHAR(500) NOT NULL,
  rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  status VARCHAR(12) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  approved_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS public_reviews_approved_idx
  ON public_reviews (approved_at DESC, id DESC)
  WHERE status = 'approved';

CREATE INDEX IF NOT EXISTS public_reviews_pending_idx
  ON public_reviews (created_at ASC)
  WHERE status = 'pending';

CREATE TABLE IF NOT EXISTS review_submission_limits (
  ip_hash CHAR(64) PRIMARY KEY,
  window_started_at TIMESTAMPTZ NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0)
);

-- Moderation queue:
-- SELECT id, name, body, rating, created_at FROM public_reviews WHERE status = 'pending' ORDER BY created_at;
-- Approve: UPDATE public_reviews SET status = 'approved', approved_at = NOW() WHERE id = <id>;
-- Reject:  UPDATE public_reviews SET status = 'rejected' WHERE id = <id>;

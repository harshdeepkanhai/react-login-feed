from passwords import hash_password, verify_password


def test_accepts_the_right_password():
    stored = hash_password("correct horse")
    assert verify_password(stored, "correct horse") is True


def test_rejects_a_wrong_password():
    stored = hash_password("correct horse")
    assert verify_password(stored, "incorrect horse") is False


def test_rejects_a_broken_hash():
    assert verify_password("not a hash", "correct horse") is False
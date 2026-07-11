from app.descriptions import DISEASE_INFO


def test_all_classes_present():
    codes = ["akiec", "bcc", "bkl", "df", "mel", "nv", "vasc"]
    assert set(codes) == set(DISEASE_INFO)
    for _code, info in DISEASE_INFO.items():
        assert {"name", "risk", "description", "recommendation"} <= set(info)

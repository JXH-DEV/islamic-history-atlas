from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(
    page_title="Prophets of the Quran",
    layout="wide",
    initial_sidebar_state="collapsed",
)

html_path = Path(__file__).parent / "dist" / "index.html"
if not html_path.exists():
    st.error("Missing dist/index.html. Run npm run build:single first.")
    st.stop()

components.html(html_path.read_text(encoding="utf-8"), height=850, scrolling=False)

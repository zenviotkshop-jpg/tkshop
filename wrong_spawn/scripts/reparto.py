"""Abre el casting.py de un episodio."""
import importlib.util as iu
def casting(f): s=iu.spec_from_file_location('casting',f); m=iu.module_from_spec(s); s.loader.exec_module(m); return m

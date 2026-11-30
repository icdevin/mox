package mox

// UIBrandName returns the configured wordmark with the default for existing installations.
func UIBrandName() string {
	if Conf.Static.UIBrandName != "" {
		return Conf.Static.UIBrandName
	}
	return "mox"
}

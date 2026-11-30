package mox

import (
	"compress/gzip"
	"context"
	"html"
	"io"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/mjl-/mox/mlog"
)

func TestUIBrand(t *testing.T) {
	oldName, oldPath := Conf.Static.UIBrandName, ConfigStaticPath
	t.Cleanup(func() { Conf.Static.UIBrandName, ConfigStaticPath = oldName, oldPath })
	ConfigStaticPath = t.TempDir() + "/mox.conf"
	for _, name := range []string{"", "Example Mail", `Mail </title><script>alert("x")</script> & friends`} {
		Conf.Static.UIBrandName = name
		want := name
		if want == "" {
			want = "mox"
		}
		if UIBrandName() != want {
			t.Fatalf("brand = %q, want %q", UIBrandName(), want)
		}
		app := &WebappFile{HTML: []byte(`<meta name="mox-ui-brand" content="__MOX_UI_BRAND__"><title>__MOX_UI_BRAND__</title><style>/* css placeholder */</style><script>/* js placeholder */</script>`)}
		for _, compressed := range []bool{false, true, false} {
			req := httptest.NewRequest("GET", "/", nil)
			if compressed {
				req.Header.Set("Accept-Encoding", "gzip")
			}
			rec := httptest.NewRecorder()
			app.Serve(context.Background(), mlog.New("test", nil), rec, req)
			if rec.Code != 200 {
				t.Fatalf("status %d: %s", rec.Code, rec.Body)
			}
			body := rec.Body.String()
			if compressed {
				reader, err := gzip.NewReader(rec.Body)
				if err != nil {
					t.Fatal(err)
				}
				data, err := io.ReadAll(reader)
				reader.Close()
				if err != nil {
					t.Fatal(err)
				}
				body = string(data)
			}
			if !strings.Contains(body, `content="`+html.EscapeString(want)+`"`) || !strings.Contains(body, "<title>"+html.EscapeString(want)+"</title>") || strings.Contains(body, "__MOX_UI_BRAND__") {
				t.Fatalf("incorrect brand escaping: %s", body)
			}
		}
	}
}

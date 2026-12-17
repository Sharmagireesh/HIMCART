"""Local preview server for the HimCart website.

Run:  python3 serve.py        then open http://localhost:8765
Sends no-cache headers so edits show up on a normal refresh.
"""
import functools
import http.server
import os
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
ROOT = os.path.dirname(os.path.abspath(__file__))


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()


def start(port):
    """Bind to `port`; if it's taken, try the next few ports."""
    handler = functools.partial(Handler, directory=ROOT)
    for p in range(port, port + 20):
        try:
            return http.server.ThreadingHTTPServer(("127.0.0.1", p), handler), p
        except OSError:
            print(f"Port {p} is busy, trying {p + 1}…")
    sys.exit("No free port found. Close the other server and try again.")


if __name__ == "__main__":
    httpd, port = start(PORT)
    print(f"\n  HimCart site running at  http://localhost:{port}\n  Press Ctrl+C to stop.\n")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        httpd.server_close()

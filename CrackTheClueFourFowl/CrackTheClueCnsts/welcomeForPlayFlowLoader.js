export const welcomeForPlayFlowLoader = `
     <html>
      <head>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            margin: 0;
            background-color: transparent;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
          }
          .spinner {
            width: 56px;
            height: 56px;
            border: 11px #004dff double;
            border-left-style: solid;
            border-radius: 50%;
            animation: spin 0.75s infinite linear;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        </style>
      </head>
      <body>
        <div class="spinner"></div>
      </body>
    </html>
  `;

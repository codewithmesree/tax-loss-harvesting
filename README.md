# Tax Loss Harvesting

A React + TypeScript + Vite web application designed to help users manage and visualize their tax-loss harvesting strategy.

## Setup Instructions

To get the project up and running locally, follow these steps:

1. **Ensure you have Node.js installed** (v18 or higher is recommended).
2. **Navigate to the project directory**:
   ```bash
   cd tax-loss-harvesting
   ```
3. **Install the dependencies**:
   ```bash
   npm install
   ```
4. **Start the development server**:
   ```bash
   npm run dev
   ```
   The application will typically be available at `http://localhost:5173`.

5. **Build for production** (optional):
   ```bash
   npm run build

## Assumptions

- **Tax Rules**: The application's tax-loss harvesting logic assumes standard US tax regulations by default, including the Wash-Sale Rule (30-day window) and distinctions between short-term and long-term capital gains/losses.
- **Data Source**: The current implementation assumes data is provided either via internal mock data structures or a REST API conforming to the expected portfolio and transaction schema.
- **Environment**: Modern browser support is assumed. The project uses Tailwind CSS for styling and Lucide React for iconography.
- **Currency**: All financial values are assumed to be in USD unless otherwise specified in the UI.

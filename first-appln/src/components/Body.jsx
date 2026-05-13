// components/Body.jsx

function Body() {
    return (
        <main style={styles.body}>
            <h2>Welcome to React</h2>

            <p>
                This is a simple website created using
                React components.
            </p>

            <button>Learn More</button>
        </main>
    );
}

const styles = {
    body: {
        padding: "40px",
        textAlign: "center"
    }
};

export default Body;
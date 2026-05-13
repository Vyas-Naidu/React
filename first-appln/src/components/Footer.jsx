// components/Footer.jsx

function Footer() {
    return (
        <footer style={styles.footer}>
            <p>© 2026 My Website</p>
        </footer>
    );
}

const styles = {
    footer: {
        backgroundColor: "#222",
        color: "white",
        padding: "15px",
        textAlign: "center",
        marginTop: "20px"
    }
};

export default Footer;